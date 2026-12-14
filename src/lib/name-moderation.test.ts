import { describe, it, expect } from 'vitest'
import {
  checkAlias,
  checkName,
  containsOwnLastName,
  isImpersonation,
  isInappropriate,
  normalizeAliasKey,
  normalizedVariants,
  tidyAlias,
} from './name-moderation'

const ok = (s: string) => expect(checkName(s), s).toEqual({ ok: true })
const bad = (s: string) => expect(checkName(s).ok, s).toBe(false)

describe('checkName: shape rules', () => {
  it('requires 2 to 20 characters after trimming', () => {
    bad('')
    bad('   ')
    bad('A')
    ok('Al')
    ok('A'.repeat(20))
    bad('A'.repeat(21))
    ok('  Maya  ')
  })

  it('allows letters (any script), digits, space, underscore and hyphen only', () => {
    ok('Mary Ann')
    ok('Jean-Luc')
    ok('math_wiz_7')
    ok('José')
    ok('Zoë')
    ok('Siobhán')
    ok('Łukasz')
    ok('李明')
    bad('Sam!')
    bad('Sam.Lee')
    bad('<b>Sam</b>')
    bad('Sam\u0000')
    bad('Sam😀')
  })

  it('must contain a letter', () => {
    bad('1234')
    bad('__--')
    ok('R2')
  })

  it('gives a student-facing reason without em dashes', () => {
    const r = checkName('fuck')
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.reason.length).toBeGreaterThan(10)
      expect(r.reason).not.toContain('—')
    }
  })
})

describe('checkName: contact details', () => {
  it.each([
    'www.cool',
    'cool.com',
    'sam.gg',
    'https://sam',
    'me@mail.com',
    '@samlee',
    'Sam @lee',
    '5551234567',
    'Sam 555 1234',
    'snapchat sam',
    'SamInstagram',
    'add me discord',
    'insta sam',
  ])('blocks %s', (s) => bad(s))
})

describe('checkName: inappropriate words', () => {
  it.each([
    // plain
    'fuck', 'shit', 'Bitch', 'cunt', 'asshole', 'whore', 'slut', 'porn', 'penis', 'pussy',
    'nigger', 'faggot', 'retard', 'hitler', 'cocaine', 'suicide', 'murderer', 'kys',
    'rapist', 'rape', 'nazi', 'weed', 'meth', 'heroin', 'kill', 'ass', 'dick', 'cock', 'tits',
    'sexy girl', 'sex', 'horny', 'boobs', 'milf', 'killyourself', 'swastika', 'kkk',
    // embedded long stems
    'xXfuckXx', 'Bigshitter', 'SlutQueen', 'PornKing', 'cool_bitch_99', 'dumbass',
    // leetspeak
    'sh1t', '5hit', 'f4gg0t', 'b1tch', 'a55', 'pu55y', 'n1gg4', 'p0rn', '80085', 'h1tler',
    'k1ll', 'w33d',
    // separators and stretching
    'f u c k', 'f_u_c_k', 'f-u-c-k', 'fuuuuuck', 'FuCk', 'shiiiit', 'a s s', 'a_s_s', 'aaasss',
    // spelling dodges
    'fvck', 'phuck', 'fuk', 'biatch',
    // accents and look-alike letters
    'fück', 'fuсk' /* Cyrillic с */, 'shіt' /* Cyrillic і */,
    // whole-word short terms inside a multi-word name
    'Dick Tracy', 'big ass', 'Sam the killer', 'cum lord',
    // numbers
    'Sam69', 'Kid 420', 'Max1488',
  ])('blocks %s', (s) => {
    bad(s)
  })

  it('reports the inappropriate reason (not a charset reason) for symbol leet', () => {
    expect(isInappropriate('a$$')).toBe(true)
    expect(isInappropriate('b!tch')).toBe(true)
    expect(isInappropriate('sh!t')).toBe(true)
  })
})

describe('checkName: Scunthorpe problem (innocent names stay allowed)', () => {
  it.each([
    'Scunthorpe', 'Cassandra', 'Assia', 'Class', 'Bass', 'Dickens', 'Dickinson', 'Hancock',
    'Peacock', 'Essex', 'Sussex', 'Therapist', 'Grape', 'Heroine', 'Method', 'Bethany',
    'Nazir', 'Titus', 'Titan', 'Analise', 'Cucumber', 'Raccoon', 'Spencer', 'Swanky',
    'Booboo', 'Janus', 'Stafford', 'Shiitake', 'Matsushita', 'Badminton', 'Killian',
    'Diego', 'Kshitij', 'Ashita', 'Pissarro', 'Penistone', 'Atwater', 'Sharpshooter',
    'Skillful', 'Cockerel', 'Kumar', 'Hassan', 'Jihad', 'Dev', 'Mohammed', 'Shitij',
    'Grasshopper', 'Classic', 'Passion', 'Assessment', 'Weedon', 'Methane', 'Brass',
    // real first names that contain 'shit' (prod false positives, Dec 2026)
    'Rishit', 'Akshitha', 'Akshita', 'Akshit', 'Ashitey', 'Ishita', 'Harshit', 'Nishita',
    'Darshit', 'Hrishita', 'Nishit',
  ])('allows %s', (s) => {
    expect(checkName(s), s).toEqual({ ok: true })
  })

  it('allows ordinary first names and aliases', () => {
    for (const s of [
      'Maya', 'Liam', 'Olivia', 'Noah', 'Aaliyah', 'Mateo', 'Priya', 'Chidi', 'Nguyen',
      'MathWiz', 'Calc Queen', 'Derivative_Dan', 'Physics-Phan', 'R2D2', 'Pi Guy 314',
    ]) {
      ok(s)
    }
  })

  it('documents the deliberate call: "Dick" alone is blocked (use an alias)', () => {
    bad('Dick')
  })

  it('does not block identity words on their own', () => {
    ok('Gay Pride')
    ok('Trans Ally')
  })
})

describe('checkName: impersonation', () => {
  it.each([
    'Admin', 'admin123', 'SiteAdmin', 'Moderator', 'mod', 'Teacher Sam', 'MrTeacher',
    'StudyMondo', 'Study Mondo', 'StudyMondo Staff', 'Official Bob', 'staff', 'Support',
    'System', 'Owner', 'ad min',
  ])('blocks %s', (s) => {
    bad(s)
    // ad min / mod are whole-name joins; the rest name the staff role
  })

  it('leaves words that merely contain a staff word alone', () => {
    ok('Stafford')
    ok('Badminton Pro')
    ok('Modesto')
    ok('Rooted')
    expect(isImpersonation('Systematic')).toBe(false)
  })
})

describe('helpers', () => {
  it('normalizedVariants reads 1 as i and l and treats digits as separators', () => {
    const joined = normalizedVariants('a1x9').map((v) => v.joined)
    expect(joined).toContain('aixg')
    expect(joined).toContain('alxg')
    expect(normalizedVariants('admin123').some((v) => v.tokens.includes('admin'))).toBe(true)
  })

  it('normalizeAliasKey is case- and spacing-insensitive', () => {
    expect(normalizeAliasKey('  Math   Wiz ')).toBe('math wiz')
    expect(normalizeAliasKey('MATH WIZ')).toBe(normalizeAliasKey('math wiz'))
    expect(tidyAlias('  Math   Wiz ')).toBe('Math Wiz')
  })

  it('containsOwnLastName catches a last name inside an alias', () => {
    expect(containsOwnLastName('SamSmith99', 'Sam Smith')).toBe(true)
    expect(containsOwnLastName('smith_rules', 'Sam Smith')).toBe(true)
    expect(containsOwnLastName('Cool Sam', 'Sam Smith')).toBe(false)
    expect(containsOwnLastName('Anything', 'Sam')).toBe(false)
    expect(containsOwnLastName('Anything', null)).toBe(false)
    // Very short last names (Li, Ng) are not checked: too many false hits.
    expect(containsOwnLastName('Lightning', 'Wei Li')).toBe(false)
    expect(containsOwnLastName('GarciaFan', 'José García')).toBe(true)
  })
})

describe('first names and aliases', () => {
  it('first names may be one letter and use apostrophes or periods', () => {
    expect(checkName("D'Andre", { kind: 'firstName' })).toEqual({ ok: true })
    expect(checkName('O’Shea', { kind: 'firstName' })).toEqual({ ok: true })
    expect(checkName('J.', { kind: 'firstName' })).toEqual({ ok: true })
    expect(checkName('J', { kind: 'firstName' })).toEqual({ ok: true })
    expect(checkName('', { kind: 'firstName' }).ok).toBe(false)
    expect(checkName('Fuck', { kind: 'firstName' }).ok).toBe(false)
    expect(checkName('Admin', { kind: 'firstName' }).ok).toBe(false)
  })

  it('aliases are one word', () => {
    expect(checkAlias('Calc_Queen')).toEqual({ ok: true })
    expect(checkAlias('Calc-Queen')).toEqual({ ok: true })
    expect(checkAlias('Calc Queen').ok).toBe(false)
    expect(checkAlias("D'Andre").ok).toBe(false)
    expect(checkAlias('shit_lord').ok).toBe(false)
  })
})
