// Masks swearing and slurs in anything players type (names, chat, notes). A short list on purpose:
// whole-word matching for English, so ordinary words and clue text are never touched.
const WORDS = ['fuck', 'fucking', 'fucker', 'fuk', 'shit', 'bitch', 'cunt', 'dick', 'cock', 'pussy', 'whore', 'slut', 'bastard', 'asshole', 'wanker', 'twat', 'nigger', 'nigga', 'faggot', 'fag', 'retard', 'rape', 'rapist', 'porn', 'nazi', 'kys'];
const PHRASES = ['傻逼', '傻屄', '煞笔', '操你', '草你妈', '你妈的', '他妈的', '妈逼', '鸡巴', '婊子', '贱人', '强奸', '去死', '死全家', '狗娘养', '王八蛋', '杂种', '支那'];

const spaced = (w) => [...w].join('[\\s._*-]*');
const english = new RegExp(`(?<![a-z])(?:${WORDS.map(spaced).join('|')})(?:s|ed|er)?(?![a-z])`, 'gi');
const chinese = new RegExp(PHRASES.join('|'), 'g');

export const filterText = (text) => String(text).replace(english, (m) => '*'.repeat(m.length)).replace(chinese, (m) => '*'.repeat(m.length));
