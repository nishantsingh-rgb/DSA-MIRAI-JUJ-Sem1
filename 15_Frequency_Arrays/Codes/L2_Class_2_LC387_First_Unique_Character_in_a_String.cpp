#include <iostream>
#include <string>
using namespace std;

int firstUniqChar(const string &s) {
    int count[26] = {0};
    for (char c : s) {
        count[c - 'a']++;               // pass 1: count every letter
    }
    for (int i = 0; i < (int)s.size(); i++) {
        if (count[s[i] - 'a'] == 1) {   // pass 2: first letter seen once
            return i;
        }
    }
    return -1;
}

int main() {
    string words[] = {"leetcode", "loveleetcode", "aabb"};

    for (string w : words) {
        cout << "\"" << w << "\" -> " << firstUniqChar(w) << endl;
    }
    return 0;
}
