#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool isAnagram(const string &s, const string &t) {
    if (s.size() != t.size()) {
        return false;
    }
    int count[26] = {0};                // one slot per letter a..z
    for (char c : s) {
        count[c - 'a']++;               // add letters of s
    }
    for (char c : t) {
        count[c - 'a']--;               // remove letters of t
    }
    for (int i = 0; i < 26; i++) {
        if (count[i] != 0) {
            return false;
        }
    }
    return true;
}

int main() {
    vector<string> first  = {"anagram", "rat", "listen"};
    vector<string> second = {"nagaram", "car", "silent"};

    for (int i = 0; i < (int)first.size(); i++) {
        cout << first[i] << " / " << second[i] << " -> "
             << (isAnagram(first[i], second[i]) ? "true" : "false") << endl;
    }
    return 0;
}
