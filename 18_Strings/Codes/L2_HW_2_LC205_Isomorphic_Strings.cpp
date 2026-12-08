#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool isIsomorphic(const string &s, const string &t) {
    vector<int> sToT(128, -1);              // s char -> t char it maps to
    vector<int> tToS(128, -1);              // t char -> s char (no two share one)
    for (int i = 0; i < (int)s.size(); i++) {
        int a = s[i], b = t[i];
        if (sToT[a] == -1 && tToS[b] == -1) {
            sToT[a] = b;                    // new pair: remember both directions
            tToS[b] = a;
        } else if (sToT[a] != b || tToS[b] != a) {
            return false;                   // breaks an earlier mapping
        }
    }
    return true;
}

int main() {
    cout << "\"egg\", \"add\"       -> " << (isIsomorphic("egg", "add") ? "true" : "false") << endl;
    cout << "\"foo\", \"bar\"       -> " << (isIsomorphic("foo", "bar") ? "true" : "false") << endl;
    cout << "\"paper\", \"title\"   -> " << (isIsomorphic("paper", "title") ? "true" : "false") << endl;
    cout << "\"badc\", \"baba\"     -> " << (isIsomorphic("badc", "baba") ? "true" : "false") << endl;
    return 0;
}
