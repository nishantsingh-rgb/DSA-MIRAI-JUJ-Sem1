#include <iostream>
#include <string>
using namespace std;

bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int maxVowels(const string &s, int k) {
    int count = 0;
    for (int i = 0; i < k; i++) {
        if (isVowel(s[i])) {
            count++;
        }
    }
    int best = count;
    for (int i = k; i < (int)s.size(); i++) {
        if (isVowel(s[i])) {
            count++;                        // new char enters the window
        }
        if (isVowel(s[i - k])) {
            count--;                        // old char leaves the window
        }
        if (count > best) {
            best = count;
        }
    }
    return best;
}

int main() {
    cout << "s = \"abciiidef\", k = 3 -> " << maxVowels("abciiidef", 3) << endl;
    cout << "s = \"aeiou\", k = 2 -> " << maxVowels("aeiou", 2) << endl;
    cout << "s = \"leetcode\", k = 3 -> " << maxVowels("leetcode", 3) << endl;
    cout << "s = \"rhythms\", k = 4 -> " << maxVowels("rhythms", 4) << endl;
    return 0;
}
