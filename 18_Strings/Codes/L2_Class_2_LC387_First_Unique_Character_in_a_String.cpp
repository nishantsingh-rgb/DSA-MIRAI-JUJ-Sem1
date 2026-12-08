#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int firstUniqChar(const string &s) {
    unordered_map<char, int> freq;          // character -> how many times
    for (int i = 0; i < (int)s.size(); i++) {
        freq[s[i]]++;                       // pass 1: count
    }
    for (int i = 0; i < (int)s.size(); i++) {
        if (freq[s[i]] == 1) {              // pass 2: walk in string order
            return i;
        }
    }
    return -1;
}

int main() {
    cout << "\"leetcode\"     -> " << firstUniqChar("leetcode") << endl;
    cout << "\"loveleetcode\" -> " << firstUniqChar("loveleetcode") << endl;
    cout << "\"aabb\"         -> " << firstUniqChar("aabb") << endl;
    return 0;
}
