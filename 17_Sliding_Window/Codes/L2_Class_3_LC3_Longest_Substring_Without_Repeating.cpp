#include <iostream>
#include <string>
#include <vector>
using namespace std;

int lengthOfLongestSubstring(const string &s) {
    vector<int> count(128, 0);              // count of each character in window
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        char c = s[right];
        count[c]++;                         // expand: take s[right]
        while (count[c] > 1) {              // repeat found: shrink until c is unique
            count[s[left]]--;
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
        }
    }
    return best;
}

int main() {
    cout << "\"abcabcbb\" -> " << lengthOfLongestSubstring("abcabcbb") << endl;
    cout << "\"bbbbb\"    -> " << lengthOfLongestSubstring("bbbbb") << endl;
    cout << "\"pwwkew\"   -> " << lengthOfLongestSubstring("pwwkew") << endl;
    cout << "\"\"         -> " << lengthOfLongestSubstring("") << endl;
    return 0;
}
