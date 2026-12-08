#include <iostream>
#include <string>
#include <vector>
using namespace std;

string reverseWords(const string &s) {
    vector<string> words;
    string current = "";
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == ' ') {
            if (current != "") {
                words.push_back(current);   // a word just ended
                current = "";
            }
        } else {
            current += s[i];
        }
    }
    if (current != "") {
        words.push_back(current);           // last word has no space after it
    }

    string result = "";
    for (int i = (int)words.size() - 1; i >= 0; i--) {
        result += words[i];
        if (i > 0) {
            result += " ";                  // single space between words only
        }
    }
    return result;
}

int main() {
    string a = "the sky is blue";
    string b = "  hello world  ";
    string c = "a good   example";
    cout << "\"" << a << "\" -> \"" << reverseWords(a) << "\"" << endl;
    cout << "\"" << b << "\" -> \"" << reverseWords(b) << "\"" << endl;
    cout << "\"" << c << "\" -> \"" << reverseWords(c) << "\"" << endl;
    return 0;
}
