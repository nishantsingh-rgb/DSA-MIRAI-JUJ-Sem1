#include <iostream>
#include <string>
using namespace std;

bool repeatedSubstringPattern(const string &s) {
    int n = s.size();
    for (int len = 1; len <= n / 2; len++) {        // try each prefix length
        if (n % len != 0) {
            continue;                               // prefix must divide n exactly
        }
        string prefix = s.substr(0, len);
        string built = "";
        for (int k = 0; k < n / len; k++) {
            built += prefix;                        // repeat the prefix
        }
        if (built == s) {
            cout << "  pattern \"" << prefix << "\" x " << n / len << endl;
            return true;
        }
    }
    return false;
}

int main() {
    cout << "\"abab\"" << endl;
    cout << (repeatedSubstringPattern("abab") ? "true" : "false") << endl;
    cout << "\"aba\"" << endl;
    cout << (repeatedSubstringPattern("aba") ? "true" : "false") << endl;
    cout << "\"abcabcabcabc\"" << endl;
    cout << (repeatedSubstringPattern("abcabcabcabc") ? "true" : "false") << endl;
    return 0;
}
