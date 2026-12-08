#include <iostream>
#include <string>
using namespace std;

int strStr(const string &haystack, const string &needle) {
    int n = haystack.size(), m = needle.size();
    for (int start = 0; start + m <= n; start++) {     // every possible start
        int j = 0;
        while (j < m && haystack[start + j] == needle[j]) {
            j++;                                        // match char by char
        }
        if (j == m) {
            return start;                               // all m chars matched
        }
    }
    return -1;
}

int main() {
    cout << "\"sadbutsad\", \"sad\"   -> " << strStr("sadbutsad", "sad") << endl;
    cout << "\"leetcode\", \"leeto\"  -> " << strStr("leetcode", "leeto") << endl;
    cout << "\"hello\", \"ll\"        -> " << strStr("hello", "ll") << endl;
    cout << "Built-in find: " << (int)string("hello").find("ll") << endl;
    return 0;
}
