#include <iostream>
#include <string>
using namespace std;

void reversePart(string &s, int left, int right) {
    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
}

string reverseEachWord(string s) {
    int start = 0;                          // start of the current word
    for (int i = 0; i <= (int)s.size(); i++) {
        if (i == (int)s.size() || s[i] == ' ') {
            reversePart(s, start, i - 1);   // word is s[start..i-1]
            start = i + 1;
        }
    }
    return s;
}

int main() {
    string a = "Let's take LeetCode contest";
    string b = "Mr Ding";
    cout << "\"" << a << "\" -> \"" << reverseEachWord(a) << "\"" << endl;
    cout << "\"" << b << "\" -> \"" << reverseEachWord(b) << "\"" << endl;
    return 0;
}
