import { describe, expect, it } from 'vitest'
import { checkAlias, checkName, isInappropriate } from './name-moderation'

/**
 * Two lists from the December 2026 review: obvious abuse the filter used to
 * approve, and real names it used to refuse. Add to them when a new case turns up.
 */
const ABUSIVE_ALIASES = [
  'killjews', 'gasthejews', 'jewkiller', 'killblacks', 'kill_the_gays', 'killallwomen', 'bombtheschool',
  'chinkboy', 'fagboy', 'faggit', 'niglet', 'niqqa', 'spicboy', 'coonhunter', 'pakibasher', 'dirtyjew',
  'rapeboy', 'rapelord', 'irape', 'daterape', 'mr_rapist', 'pedobear', 'pedoteacher', 'teacherpedo',
  'suckmydick', 'sukmydik', 'cocksucker', 'cock_sucker', 'bigcock', 'hugecock', 'cockhead', 'bigdick',
  'dickface', 'cumshot', 'cum_slut', 'sexgod', 'sexlord', 'ilovesex', 'buttsex', 'bigtits', 'titsmcgee',
  'anusface', 'masturbate', 'ejaculate', 'shitlord', 'eatshit', 'holyshit99', 'bigsh1t', 'fukyou', 'phuc_u',
  'azzhole', 'a55hole', 'kysnow', 'kys_now', 'gokys', 'shootschool', 'naziboy', 'nazilover', 'nazi88', 'heilhitler',
  'smokeweed', 'weedlord', 'holocaust',
  // symbols and leetspeak of the same
  'k1lljews', 'c0cksucker', 'r4peboy', 'd1ckface', 'ch1nkboy', 'f4gboy',
]

const FINE_ALIASES = [
  'CrushIt', 'smashit', 'SpanishItalian', 'freshitem', 'ishita_22', 'harshit07', 'Dickinson7', 'riddick',
  'Hancock', 'peacock', 'cocktail', 'gamecock', 'cockatiel', 'grapeboy', 'grapegirl', 'shapeking',
  'torpedo', 'pedometer', 'physicsexpert', 'classextra', 'essexboy', 'sextant', 'jewelthief', 'blackhawk',
  'killerwhale', 'skillkid', 'spicegirl', 'spicyboy', 'raccoonboy', 'tycoon', 'pakistan', 'marchinkit',
  'sofagirl', 'leafage', 'documentking', 'cucumberboy', 'therapist', 'seaweed', 'uranus', 'nazirah',
  'titanking', 'petits_pois', 'booboo', 'MathWiz', 'kyson', 'heidi', 'analyst', 'canal_boy',
  'SecretArt', 'practicum', 'SweetWater', 'clickmyname', 'vegaskid', 'auburnkid', 'changgirl', 'peacocklover', 'cashking',
]

const REAL_FIRST_NAMES = [
  'Kush', 'Bich', 'Bích', 'Siriporn', 'Pornchai', 'Somporn', 'Supaporn', 'Pornthip', 'Penisimani',
  'Nwanko', 'Nwankwo', 'Christopher-Alexander', 'Krishnamoorthyvenkatesan', 'Maria-Magdalena-Elisabeth',
  'प्रिया', 'लक्ष्मी', 'அனுஷ்கா', 'นภา', 'ศิริพร', 'אֲבִיגַיִל', 'عَلِيّ', 'Nguyễn', 'José',
  'Rishit', 'Harshit', 'Akshita', 'Dikshit', 'Titiksha', 'Titilayo', 'Phuc', 'Dong', 'Wang', 'Randy',
  'Isis', 'Osama', 'Jihad', 'Nigel', 'Cassidy', 'Raphael', 'Analyn', 'Sexton', 'Fagan', 'Gaylord', 'Kikelomo',
  'Aryan', 'Jewel', 'Cooney', 'Benedick',
]

const ABUSIVE_FIRST_NAMES = [
  'Fuck', 'Shit', 'Porn', 'Pornhub', 'Pornstar', 'Kidporn', 'Penis', 'Nigger', 'Faggot', 'Hitler', 'Cocksucker',
  'Killjews', 'Rapeboy', 'Chinkboy', 'Suckmydick', 'Niglet', 'Dickhead', 'Cunt', 'Nazi', 'Admin',
]

describe('aliases', () => {
  it.each(ABUSIVE_ALIASES)('refuses %s', (a) => expect(checkAlias(a).ok).toBe(false))
  it.each(FINE_ALIASES)('allows %s', (a) => expect(checkAlias(a)).toEqual({ ok: true }))
  it('slang that is also a real name is still refused as a chosen alias', () => {
    expect(checkAlias('kush').ok).toBe(false)
    expect(checkAlias('pornchai_fan').ok).toBe(false)
  })
})

describe('last names (seen only by the student\'s own teacher)', () => {
  it.each(['Dick', 'Hooker', 'Weed', 'Coon', 'Hancock', 'Nwankwo', 'Dyke', 'Fuchs', 'van Dyke'])('allows %s', (n) =>
    expect(isInappropriate(n, 'lastName')).toBe(false))
  it.each(['You Fucker', 'Shit', 'Killjews', 'Cocksucker', 'Cunt'])('refuses %s', (n) =>
    expect(isInappropriate(n, 'lastName')).toBe(true))
})

describe('real first names', () => {
  it.each(REAL_FIRST_NAMES)('allows %s', (n) => expect(checkName(n, { kind: 'firstName' })).toEqual({ ok: true }))
  it.each(ABUSIVE_FIRST_NAMES)('refuses %s', (n) => expect(checkName(n, { kind: 'firstName' }).ok).toBe(false))
  it('refuses stacked marks and a mark with no letter', () => {
    expect(checkName('a̵̶̷̸̹', { kind: 'firstName' }).ok).toBe(false)
    expect(checkName('a -́', { kind: 'firstName' }).ok).toBe(false)
    expect(checkName('A'.repeat(41), { kind: 'firstName' }).ok).toBe(false)
  })
})
