/**
 * Name moderation for anything another student, a guest or the public can see:
 * first names shown on boards and aliases (chosen usernames).
 *
 * Owner rule (2026-12-14): an alias is allowed only if it is appropriate for
 * children under 18; a student whose public name fails must change it before
 * playing (see nameChangeRequired in display-name.ts and name-gate-server.ts).
 *
 * How it works
 *  1. Shape: 2-20 characters (first names 1-40); letters (any script, with
 *     their combining marks), digits, space, "_" and "-" only; must contain a
 *     letter.
 *  2. Contact details: URLs, emails, @handles, phone-like digit runs and
 *     social-app names are refused (child safety: no off-site contact).
 *  3. Content: the text is normalized (accents stripped, common Cyrillic/Greek
 *     look-alikes mapped to Latin, lowercased, leetspeak mapped:
 *     0>o 1>i|l 3>e 4>a 5>s 7>t 8>b 9>g @>a $>s), then checked two ways:
 *     - SUBSTRING stems: long or unambiguous stems, matched anywhere in the
 *       name with every separator removed ("f u_c-k", "xXfuckXx"). Repeated
 *       letters are tolerated ("fuuuuck").
 *     - TOKEN terms: short or ambiguous words, matched only as a whole word
 *       (or when the whole name spells them). This is what keeps ordinary
 *       names safe from the "Scunthorpe problem".
 *     A small SAFE_WORDS list is removed before the substring pass for known
 *     innocent words that contain a stem (Scunthorpe, Shiitake, Badminton...).
 *     - COMPOUNDS: an ambiguous short word is refused when it is joined to a
 *       word that makes the meaning plain ("cocksucker", "rapeboy",
 *       "killjews"), so "Hancock", "Grape" and "Jewel" stay fine.
 *     - ALIASES ONLY: "shit" and "dick" are also matched inside a word, with
 *       an allow-list of real names and words. A real FIRST name is never
 *       refused on that weaker evidence, and a few real names that are also
 *       slang (Kush, Bich) are allowed as first names.
 *  4. Impersonation of staff (admin, moderator, teacher, StudyMondo, staff,
 *     official, support...).
 *
 * Documented decisions (covered by name-moderation.test.ts)
 *  - "Scunthorpe", "Cassandra", "Dickens", "Dickinson", "Hancock", "Essex",
 *    "Therapist", "Grape", "Heroine", "Method", "Nazir", "Titus", "Analise"
 *    are ALLOWED (their stems are token-only or safe-listed).
 *  - "Dick" alone is BLOCKED even though it is a real nickname: it is a
 *    whole-word match. That student can choose an alias such as "Richard".
 *  - Identity words (gay, lesbian, trans, queer...) are NOT blocked on their
 *    own: blocking them would treat identities as insults. Insulting compounds
 *    are left to the FLAGGED status (teacher/owner review).
 *  - Standalone digit runs 69, 420 and 1488 are blocked (sexual, drug, hate).
 *  - Real first names that are also flagged words are not blocked when they
 *    are names first ("Jihad", "Dev" are allowed); "Kshitij" and "Ashita"
 *    (which contain a stem) are safe-listed.
 *  - Non-Latin scripts are allowed (students' real names); the word lists are
 *    English, so those rely on the FLAGGED review path.
 */

export type NameCheckResult = { ok: true } | { ok: false; reason: string }

export const NAME_MIN_LENGTH = 2
export const NAME_MAX_LENGTH = 20
/** Real first names can be long ("Christopher-Alexander", "Krishnamoorthyvenkatesan"). */
export const FIRST_NAME_MAX_LENGTH = 40

/** An alias is a choice, so it is held to a stricter list than a real first name. */
export type NameKind = 'alias' | 'firstName' | 'lastName'

const REASON_INAPPROPRIATE =
  'That name is not appropriate for StudyMondo. Please choose a different one.'
const REASON_IMPERSONATION =
  "That name looks like a staff or official account. Please choose a different one."
const REASON_CONTACT =
  "Names can't include links, emails, phone numbers, social media handles or app names."

// ── Word lists ──────────────────────────────────────────────────────────────
// Lowercase, letters only. Keep each group sorted-ish and commented.

/** Matched anywhere (separators removed). Only stems with no common innocent containment. */
const SUBSTRING_STEMS: readonly string[] = [
  // profanity
  'fuck', 'fvck', 'phuck', 'fucc', 'motherf', 'bitch',
  // 'shit' is NOT a substring stem: it sits inside common names (Rishit,
  // Akshita, Ishita, Harshit, Kshitij, Ashitey). Only unambiguous compounds
  // match anywhere; the bare word is a TOKEN term below.
  'bullshit', 'shithead', 'shitface', 'horseshit', 'dipshit', 'batshit', 'apeshit', 'shitty', 'shitter', 'biatch', 'bastard', 'cunt',
  'twat', 'wank', 'bollock', 'asshole', 'arsehole', 'dickhead', 'dumbass', 'jackass',
  'badass', 'douche', 'piss', 'skank', 'whore', 'slut', 'titty', 'titties',
  // sexual
  'porn', 'penis', 'vagina', 'pussy', 'boobies', 'blowjob', 'handjob', 'dildo', 'orgasm',
  'hentai', 'milf', 'sexy', 'xxx', 'molest', 'pedophile', 'paedophile', 'incest', 'testicle',
  'scrotum', 'nudes', 'naked', 'horndog', 'onlyfans',
  // slurs and hate
  'nigg', 'nigga', 'faggot', 'fagot', 'tranny', 'retard', 'wetback', 'beaner', 'raghead',
  'towelhead', 'neonazi', 'hitler', 'kkk', 'swastika', 'whitepower', 'siegheil',
  // drugs
  'cocaine', 'ecstasy', 'marijuana', 'cannabis', 'fentanyl', 'crackhead', 'methhead',
  // violence and self-harm
  'murder', 'suicide', 'killyourself', 'killurself', 'killyou', 'killme', 'selfharm',
  'cutmyself', 'terrorist', 'genocide', 'massacre', 'behead', 'schoolshoot',
  'holocaust', 'auschwitz', 'gaschamber', 'lynchmob', 'shootupthe', 'shootupschool',
  // unambiguous sexual terms and insults
  'suckmy', 'sukmy', 'azzhole', 'deepthroat', 'deeznut', 'masturbat', 'ejaculat', 'jerkoff', 'gangbang',
  'creampie', 'bukkake', 'fellatio', 'cunnilingus', 'strapon', 'prostitut', 'butthole', 'buttplug',
  'shemale', 'cameltoe', 'fukyou', 'fckyou', 'phucyou', 'fucku', 'cumshot', 'cumdump', 'cumguzz',
  // unambiguous slurs
  'niglet', 'nignog', 'niqqa', 'niqqer', 'faggit', 'chingchong', 'junglebunny', 'porchmonkey',
  'cameljockey', 'jigaboo', 'zipperhead', 'retart',
]

/**
 * Matched inside a single word, for ALIASES only: too many real first names
 * contain them ("Rishit", "Benedick"). ALIAS_SAFE_WORDS are removed first.
 */
const ALIAS_WORD_STEMS: readonly string[] = ['shit', 'dick']
const ALIAS_SAFE_WORDS: readonly string[] = [
  // names with "shit"
  'rishit', 'harshit', 'akshit', 'lakshit', 'darshit', 'dikshit', 'dakshit', 'rakshit', 'nishit', 'ishita',
  'kshitij', 'kshitiz', 'shitij', 'shitiz', 'ashita', 'ashitey', 'krishit', 'hrishit', 'mishita', 'vishita',
  'vashishit', 'deshitha', 'yoshita', 'kinoshita', 'morishita', 'yamashita', 'miyashita', 'noshita',
  // "... it" phrases
  'crushit', 'pushit', 'smashit', 'rushit', 'brushit', 'flashit', 'dashit', 'mashit', 'washit', 'trashit',
  'slashit', 'wishit', 'dishit', 'fishit', 'finishit', 'cashit', 'lashit', 'hashit', 'polishit',
  'freshitem', 'shital',
  // names and words with "dick"
  'dickens', 'dickins', 'dickinson', 'dickenson', 'dickerson', 'dickson', 'dickason', 'dickey', 'dickie',
  'dicken', 'benedick', 'riddick', 'reddick', 'burdick', 'maddick', 'braddick', 'craddick', 'chaddick',
  'haddick', 'murdick', 'bodick', 'tzadick', 'medick', 'mobydick', 'hickorydickory',
]

/**
 * Short ambiguous words joined to something that settles the meaning. Run on
 * the whole name with separators removed, for aliases and first names alike.
 */
const COMPOUND_RES: readonly RegExp[] = [
  // sexual
  /(suck|big|huge|mega|hard|long|black|fat|tiny|my|your|lick|love|ride|eat)(my|your|the|some)?(cock|kok)(s|z)?$/,
  /(?<!pea|han|wood|game|hitch)cock(suck|suk|head|face|block|ring|slut|lover|eater|rider|monger|gobbler|in(ur|your|my))/,
  /(?<![csf])lickmy/,
  /^phucu$/,
  /cum(slut|lord|boy|girl|king|queen|face|rag|bucket|stain|drip|inme|inside|onmy|lover|eater|drinker)/,
  /(^i|love|eat|drink|my|hot|lick|swallow)cum$/,
  /(?<!es|us|le)sex(god|goddess|lord|king|queen|boy|girl|toy|doll|machine|slave|addict|lover|master|offender|tape|bomb|pest|fiend|maniac|time)(?!t)/,
  /(love|want|have|having|buy|need|butt|anal|oral|phone|free|hot|like|group|teen|cyber|rough|gimme|child|kid)sex$/,
  /(big|nice|huge|fat|hot|show|love|my|your|suck|small|tiny|giant|saggy)(tit|tits|titz|boob|boobs)$/,
  /(tits|boobs)(mc|out|lover|king|queen|pls|plz|please)/,
  /anus(face|hole|lick|head|eater)/,
  /(?<![bcp])anal(queen|king|lover|bead|probe|plug|fissure|slut|god|boy|girl|rape)/,
  /(^|big|hard|huge|my)(boner|erection)s?$/,
  /(?<![gdtc])rape(boy|lord|king|man|god|gang|kid|you|her|him|them|girl|fan|time|victim|culture)/,
  /(^i|date|gang|love|like|will|child|anal|statutory|wanna|gonna)rape$/,
  /(?<!e)rapist(?!ry)/,
  /^pedo(s$|bear|teacher|file|phil|lover|king|lord|boy|man|hunter|killer|kid|guy|priest)/,
  /(^|ur|youre|your|mr|im|iam|the|is|my|big|teacher)pedo$/,
  // slurs
  /(?<![a-z])fag(boy|got|let|lord|hater|killer|girl|king|queen|master|hag|face|basher)/,
  /(gay|dirty|fat|ur|youre|im|stupid|dumb|kill|hate|damn)(the|all)?fag(s|z)?$/,
  /(?<![a-z])chink(boy|girl|eye|eyed|s$|z$|killer|hater|face|man)/,
  /(?<![a-z])(spic|gook|kike|coon|paki|wop|kaffir|dyke)(boy|girl|hunter|killer|hater|lover|basher|bashing|face|s$|z$)/,
  /(dirty|stupid|filthy|damn|fuckin|fucking)(jew|paki|spic|gook|kike|coon|chink|arab|mexican|indian)s?$/,
  // hate and violence
  /((?<!s)kill|(?<![cw])hate|(?<!u)burn|lynch|shoot|stab|bomb|murder|exterminate|(?<!c)hang|deathto|(?<![gdtc])rape)(the|all|allthe|da|these)?(jew|black|gay|muslim|mexican|asian|white|woman|women|girl|trans|arab|indian|immigrant|kid|child|people|everyone|everybody)(?!mail|bird|hawk|berry|board|math)/,
  /gas(the|all|allthe)?(jew|black|gay|muslim)/,
  /((?<!s)kill|shoot|stab|bomb|(?<!u)burn)(the|my|all|this|our|up|upthe)?(school|teacher|class(?!ic))/,
  /(jew|black|gay|muslim|mexican|asian|women|trans|arab|indian|immigrant)(killer|hater|slayer|burner|basher)/,
  /^nazi(boy|lover|lord|king|youth|party|punk|german|salute|s|z|man|girl|gang)/,
  /(neo|im|iam|ima|proud|real|heil|love)nazi(s|z)?$/,
  /^(sieg)?heil(s|yeah)?$/,
  /^(go|just|pls|plz|please|you|u|should|lol)?kys(now|already|plz|pls|lol|noob|bro|loser|kid|urself|yourself|lmao|u|you)?$/,
  // drugs
  /(smoke|smokin|smoking|sell|love|need|legalize|gotta|get|420|blunt|dank)(weed|kush|meth|crack|coke)$/,
  /(?<![a-z])(weed|meth|crack|coke)(lord|head|man|king|queen|dealer|god|smoker|addict|lover|boy)/,
]

/** Matched only as a whole word (or when the whole name, separators removed, equals it). */
const TOKEN_TERMS: readonly string[] = [
  // profanity
  'shit', 'shits', 'ass', 'asses', 'arse', 'dick', 'dicks', 'cock', 'cocks', 'prick', 'crap', 'damn',
  'fuk', 'fck', 'fk', 'wtf', 'stfu', 'hoe', 'hoes', 'thot', 'bich',
  // sexual
  'sex', 'cum', 'cumming', 'tit', 'tits', 'boob', 'boobs', 'anal', 'anus', 'horny',
  'nude', 'semen', 'rape', 'rapist', 'raped', 'raping', 'raper', 'pedo', 'pedos', 'hooker', 'erect',
  // slurs and hate
  'fag', 'fags', 'dyke', 'spic', 'chink', 'kike', 'gook', 'coon', 'paki', 'homo', 'lesbo',
  'negro', 'niga', 'nazi', 'nazis',
  // drugs
  'heroin', 'meth', 'weed', 'crack', 'stoned', 'stoner', 'lsd', 'vape', 'vaping', 'kush',
  'drunk', 'coke',
  // violence and self-harm
  'kill', 'kys', 'killer', 'die', 'shooter',
]

/** Innocent words that contain a SUBSTRING stem; removed before the substring pass. */
const SAFE_WORDS: readonly string[] = [
  'scunthorpe', 'shiitake', 'shitake', 'matsushita', 'badminton', 'swank', 'atwater',
  'pissarro', 'penistone', 'shitij', 'ashita',
  // real names that contain a stem
  'penisimani', 'nwankwo', 'nwanko', 'nwankpa', 'nwanka', 'wankel',
  'secretart', 'sweetwater',
]

/**
 * "-porn" is an ordinary ending (and "Porn-" a beginning) of Thai given
 * names, so in a FIRST name only these readings are refused.
 */
const FIRST_NAME_PORN_RE =
  /^porn(o|os|hub|star|king|queen|lord|god|boy|girl|addict|lover|fan|site|video|vid|time)?s?$|(gay|child|kid|kiddie|teen|free|love|like|watch|hot|anal|sex|my|revenge|food)porn$/

/** Real first names that are also slang: allowed as a first name, refused as an alias. */
const FIRST_NAME_OK: ReadonlySet<string> = new Set(['kush', 'bich'])

/** Staff / official impersonation, matched anywhere. */
const IMPERSONATION_STEMS: readonly string[] = [
  'admin', 'moderator', 'teacher', 'studymondo', 'official', 'administrator', 'webmaster',
]
/** Staff / official impersonation, whole word only ("Stafford" stays fine). */
const IMPERSONATION_TOKENS: readonly string[] = [
  'mod', 'mods', 'staff', 'support', 'system', 'owner', 'ceo', 'root', 'sysop', 'developer',
]
const IMPERSONATION_SAFE: readonly string[] = ['badminton']

/** Social apps: names advertising off-site contact. Whole word or anywhere for long ones. */
const CONTACT_STEMS: readonly string[] = [
  'snapchat', 'instagram', 'tiktok', 'discord', 'whatsapp', 'telegram', 'kik', 'onlyfans',
]
const CONTACT_TOKENS: readonly string[] = ['snap', 'insta']

/** Standalone digit runs that read as sexual / drug / hate references. */
const BLOCKED_NUMBERS: readonly string[] = ['69', '420', '1488']

// ── Normalization ───────────────────────────────────────────────────────────

const CONFUSABLES: Record<string, string> = {
  // Cyrillic
  'а': 'a', 'в': 'b', 'е': 'e', 'ё': 'e', 'к': 'k', 'м': 'm', 'н': 'h', 'о': 'o',
  'р': 'p', 'с': 'c', 'т': 't', 'у': 'y', 'х': 'x', 'і': 'i', 'ј': 'j', 'ѕ': 's',
  // Greek
  'α': 'a', 'β': 'b', 'ε': 'e', 'ι': 'i', 'κ': 'k', 'ν': 'v', 'ο': 'o', 'ρ': 'p',
  'τ': 't', 'υ': 'u', 'χ': 'x',
  // Misc Latin
  'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'þ': 'th',
}

const LEET_BASE: Record<string, string> = {
  '0': 'o', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '9': 'g',
  '@': 'a', '$': 's', '!': 'i', '|': 'l', '+': 't', '€': 'e',
}

/** Lowercase, strip accents, map look-alike letters. Keeps digits/symbols. */
export function foldText(text: string): string {
  const stripped = text.normalize('NFKD').replace(/\p{M}+/gu, '').toLowerCase()
  let out = ''
  for (const ch of stripped) out += CONFUSABLES[ch] ?? ch
  return out
}

/**
 * Letter-only views of the text used for matching. Three variants: "1" read
 * as "i", "1" read as "l", and digits treated as separators (so "admin123"
 * still yields the word "admin").
 */
export function normalizedVariants(text: string): { tokens: string[]; joined: string }[] {
  const folded = foldText(text)
  const variants: string[] = []
  for (const one of ['i', 'l']) {
    let s = ''
    for (const ch of folded) s += ch === '1' ? one : LEET_BASE[ch] ?? ch
    variants.push(s)
  }
  variants.push(folded.replace(/[0-9]/g, ' '))
  const seen = new Set<string>()
  const out: { tokens: string[]; joined: string }[] = []
  for (const v of variants) {
    const tokens = v.split(/[^a-z]+/).filter(Boolean)
    const joined = tokens.join('')
    const key = tokens.join(' ')
    if (seen.has(key)) continue
    seen.add(key)
    out.push({ tokens, joined })
  }
  return out
}

/** "ass" -> /a+s{2,}/ : tolerate stretched letters ("fuuuuck") without collapsing real doubles. */
function stretchPattern(term: string): string {
  let pattern = ''
  let i = 0
  while (i < term.length) {
    let j = i
    while (j < term.length && term[j] === term[i]) j++
    const n = j - i
    pattern += n === 1 ? `${term[i]}+` : `${term[i]}{${n},}`
    i = j
  }
  return pattern
}

function longestFirst(terms: readonly string[]): readonly string[] {
  // Longest first, so "kshitij" is removed before "shitij" leaves a fragment.
  return [...terms].sort((a, b) => b.length - a.length)
}

function compileSubstring(terms: readonly string[]): RegExp[] {
  return terms.map((t) => new RegExp(stretchPattern(t)))
}
function compileToken(terms: readonly string[]): RegExp[] {
  return terms.map((t) => new RegExp(`^${stretchPattern(t)}$`))
}

const SUBSTRING_RE = compileSubstring(SUBSTRING_STEMS)
/** First names: "porn" is judged by FIRST_NAME_PORN_RE instead. */
const FIRST_NAME_SUBSTRING_RE = compileSubstring(SUBSTRING_STEMS.filter((t) => t !== 'porn'))
const ALIAS_WORD_RE = compileSubstring(ALIAS_WORD_STEMS)
const SAFE_SORTED = longestFirst(SAFE_WORDS)
const ALIAS_SAFE_SORTED = longestFirst([...ALIAS_SAFE_WORDS, ...SAFE_WORDS])
const TOKEN_RE = compileToken(TOKEN_TERMS)
const IMPERSONATION_SUB_RE = compileSubstring(IMPERSONATION_STEMS)
const IMPERSONATION_TOKEN_RE = compileToken(IMPERSONATION_TOKENS)
const CONTACT_SUB_RE = compileSubstring(CONTACT_STEMS.filter((t) => t.length >= 5))
const CONTACT_TOKEN_RE = compileToken([...CONTACT_TOKENS, ...CONTACT_STEMS.filter((t) => t.length < 5)])

function removeSafe(joined: string, safe: readonly string[]): string {
  let s = joined
  for (const w of safe) s = s.split(w).join(' ')
  return s
}

function wordCandidates(v: { tokens: string[]; joined: string }): string[] {
  // Whole tokens, plus the whole name with separators removed ("a s s",
  // "a_ss"), so spaced-out short words are still caught.
  return v.joined && !v.tokens.includes(v.joined) ? [...v.tokens, v.joined] : v.tokens
}

function matches(
  text: string,
  subRe: RegExp[],
  tokenRe: RegExp[],
  safe: readonly string[],
): boolean {
  for (const v of normalizedVariants(text)) {
    const safeJoined = removeSafe(v.joined, safe)
    if (subRe.some((re) => re.test(safeJoined))) return true
    const words = wordCandidates(v)
    if (words.some((w) => tokenRe.some((re) => re.test(w)))) return true
  }
  return false
}

// ── Contact-detail patterns on the raw text ─────────────────────────────────

const URL_RE = /(https?:|www\.|\.(com|net|org|io|gg|tv|me|co|us|ly|xyz|app|dev|info|biz)\b)/i
const EMAIL_RE = /\S+@\S+\.\S+/
const HANDLE_RE = /(^|[\s_-])@\w/
const PHONE_DIGITS_MIN = 7

function hasContactDetails(raw: string): boolean {
  if (URL_RE.test(raw) || EMAIL_RE.test(raw) || HANDLE_RE.test(raw)) return true
  if ((raw.match(/\d/g) ?? []).length >= PHONE_DIGITS_MIN) return true
  return matches(raw, CONTACT_SUB_RE, CONTACT_TOKEN_RE, [])
}

function hasBlockedNumber(raw: string): boolean {
  const runs = raw.match(/\d+/g) ?? []
  return runs.some((r) => BLOCKED_NUMBERS.includes(r))
}

// ── Public API ──────────────────────────────────────────────────────────────

/** "shit" ahead of "-al" / "-em" is two words run together ("spanishitalian", "freshitem"). */
const CROSS_WORD_SHIT = /shit(?=al|em)/g

function aliasWordHit(v: { tokens: string[] }): boolean {
  return v.tokens.some((t) => {
    const rest = removeSafe(t, ALIAS_SAFE_SORTED).replace(CROSS_WORD_SHIT, ' ')
    return ALIAS_WORD_RE.some((re) => re.test(rest))
  })
}

/**
 * True when the text contains an inappropriate term (ignores shape rules).
 * `kind: 'firstName'` is for a person's real name: only unambiguous terms count.
 * `kind: 'lastName'` also skips the single-word list, because many of those
 * words are ordinary surnames (Dick, Hooker, Weed, Coon).
 */
export function isInappropriate(text: string, kind: NameKind = 'alias'): boolean {
  if (hasBlockedNumber(text)) return true
  const variants = normalizedVariants(text)
  if (variants.some((v) => COMPOUND_RES.some((re) => re.test(removeSafe(v.joined, SAFE_SORTED))))) return true
  if (kind === 'alias') {
    return matches(text, SUBSTRING_RE, TOKEN_RE, SAFE_SORTED) || variants.some(aliasWordHit)
  }
  if (variants.some((v) => wordCandidates(v).some((w) => FIRST_NAME_PORN_RE.test(w)))) return true
  return variants.some((v) => {
    if (FIRST_NAME_SUBSTRING_RE.some((re) => re.test(removeSafe(v.joined, SAFE_SORTED)))) return true
    if (kind === 'lastName') return v.tokens.includes('shit')
    return wordCandidates(v).some((w) => !FIRST_NAME_OK.has(w) && TOKEN_RE.some((re) => re.test(w)))
  })
}

/** True when the text impersonates staff or an official account. */
export function isImpersonation(text: string): boolean {
  return matches(text, IMPERSONATION_SUB_RE, IMPERSONATION_TOKEN_RE, IMPERSONATION_SAFE)
}

/**
 * Check a first name or alias that other students could see.
 * Returns a student-facing reason when it is refused.
 */
export function checkName(
  text: string,
  opts: { kind?: NameKind } = {},
): NameCheckResult {
  const raw = (text ?? '').normalize('NFC').trim()
  // Real first names may be one letter ("J") and may use apostrophes or a
  // period ("D'Andre", "O'Shea", "J."). Aliases follow the stricter shape.
  const isFirstName = opts.kind === 'firstName'
  const minLength = isFirstName ? 1 : NAME_MIN_LENGTH
  if (raw.length < minLength) {
    return {
      ok: false,
      reason: isFirstName ? 'Please enter a first name.' : `Names need at least ${NAME_MIN_LENGTH} characters.`,
    }
  }
  const maxLength = isFirstName ? FIRST_NAME_MAX_LENGTH : NAME_MAX_LENGTH
  if (raw.length > maxLength) {
    return { ok: false, reason: `Names can be at most ${maxLength} characters.` }
  }
  if (hasContactDetails(raw)) return { ok: false, reason: REASON_CONTACT }
  if (isInappropriate(raw, isFirstName ? 'firstName' : 'alias')) return { ok: false, reason: REASON_INAPPROPRIATE }
  if (isImpersonation(raw)) return { ok: false, reason: REASON_IMPERSONATION }
  // Combining marks are part of the spelling in Hindi, Thai, Hebrew, Arabic...
  // A mark must follow a letter, and long stacks ("zalgo" text) are refused.
  const shape = isFirstName ? /^[\p{L}\p{M}\p{N} _.'’-]+$/u : /^[\p{L}\p{M}\p{N} _-]+$/u
  if (!shape.test(raw) || /(^|[^\p{L}\p{M}])\p{M}/u.test(raw) || /\p{M}{4,}/u.test(raw)) {
    return {
      ok: false,
      reason: isFirstName
        ? 'First names can use letters, spaces, apostrophes and "-" only.'
        : 'Names can use letters, numbers, spaces, "_" and "-" only.',
    }
  }
  if (!/\p{L}/u.test(raw)) return { ok: false, reason: 'Names need at least one letter.' }
  return { ok: true }
}

/**
 * Check an alias (chosen username). Same rules as checkName, plus no spaces:
 * an alias is one word so that first-name trimming (publicDisplayName) never
 * cuts it, and so it can't pose as "First Last".
 */
export function checkAlias(text: string): NameCheckResult {
  const raw = (text ?? '').normalize('NFC').trim()
  if (/\s/.test(raw)) {
    return { ok: false, reason: 'Aliases can\'t contain spaces. Try "_" or "-" instead.' }
  }
  return checkName(raw, { kind: 'alias' })
}

/** Uniqueness key for aliases: trimmed, lowercased, inner whitespace collapsed. */
export function normalizeAliasKey(alias: string): string {
  return alias.normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ')
}

/** Tidy an alias for storage: trimmed with inner whitespace collapsed (case kept). */
export function tidyAlias(alias: string): string {
  return alias.normalize('NFC').trim().replace(/\s+/g, ' ')
}

/**
 * True when the alias contains the student's own last name (any name token
 * after the first, 3+ letters). Aliases must not leak a last name.
 */
export function containsOwnLastName(alias: string, fullName: string | null | undefined): boolean {
  if (!fullName) return false
  const parts = foldText(fullName).split(/[^a-z\p{L}]+/u).filter(Boolean)
  const lastNames = parts.slice(1).filter((p) => p.length >= 3)
  if (lastNames.length === 0) return false
  const aliasJoined = foldText(alias).replace(/[^a-z\p{L}]+/gu, '')
  return lastNames.some((ln) => aliasJoined.includes(ln))
}
