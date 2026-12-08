#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isPalindrome(const string &s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        if (!isalnum(s[left])) {
            left++;                         // skip spaces and punctuation
        } else if (!isalnum(s[right])) {
            right--;
        } else {
            if (tolower(s[left]) != tolower(s[right])) {
                return false;               // compare ignoring case
            }
            left++;
            right--;
        }
    }
    return true;
}

int main() {
    string a = "A man, a plan, a canal: Panama";
    string b = "race a car";
    string c = " ";
    cout << "\"" << a << "\" -> " << (isPalindrome(a) ? "true" : "false") << endl;
    cout << "\"" << b << "\" -> " << (isPalindrome(b) ? "true" : "false") << endl;
    cout << "\"" << c << "\" -> " << (isPalindrome(c) ? "true" : "false") << endl;
    return 0;
}
