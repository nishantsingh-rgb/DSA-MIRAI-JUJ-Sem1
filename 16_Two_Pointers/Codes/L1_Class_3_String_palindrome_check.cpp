#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string &s) {
    int left = 0, right = s.size() - 1;
    while (left < right) {
        if (s[left] != s[right]) {      // one mismatch is enough
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int main() {
    string words[] = {"racecar", "level", "hello", "a", "abba"};

    for (string w : words) {
        cout << w << " -> " << (isPalindrome(w) ? "palindrome" : "not palindrome") << endl;
    }
    return 0;
}
