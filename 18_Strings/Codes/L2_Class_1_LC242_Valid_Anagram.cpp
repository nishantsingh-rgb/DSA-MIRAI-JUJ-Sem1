#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

bool isAnagram(string s, string t) {        // copies, so sorting is safe
    if (s.size() != t.size()) {
        return false;                       // different lengths can never match
    }
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    cout << "  sorted: " << s << " and " << t << endl;
    return s == t;                          // anagrams sort to the same string
}

int main() {
    cout << "\"anagram\", \"nagaram\"" << endl;
    cout << (isAnagram("anagram", "nagaram") ? "true" : "false") << endl;
    cout << "\"rat\", \"car\"" << endl;
    cout << (isAnagram("rat", "car") ? "true" : "false") << endl;
    cout << "\"listen\", \"silent\"" << endl;
    cout << (isAnagram("listen", "silent") ? "true" : "false") << endl;
    return 0;
}
