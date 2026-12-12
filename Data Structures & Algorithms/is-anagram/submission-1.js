class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
 isAnagram(s, t) {
    if(s.length !== t.length) return false
  let value1 = 0;
  let value2 = 0;
  for (let i = 0; i < s.length; i++) {
    value1 += s[i].charCodeAt(0)
    value2 += t[i].charCodeAt(0)
  }
    if (value1 === value2) return true;
    else return false;
}
}
