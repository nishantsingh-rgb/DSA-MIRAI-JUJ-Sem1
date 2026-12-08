#include <iostream>
#include <string>
using namespace std;

bool isPal(const string &s, int left, int right) {
    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int countSubstrings(const string &s) {
    int n = s.size();
    int count = 0;
    for (int i = 0; i < n; i++) {           // start of substring
        for (int j = i; j < n; j++) {       // end of substring
            if (isPal(s, i, j)) {
                count++;
                cout << "  " << s.substr(i, j - i + 1) << endl;
            }
        }
    }
    return count;
}

int main() {
    cout << "s = \"abc\"" << endl;
    int total = countSubstrings("abc");
    cout << "Count = " << total << endl;
    cout << "s = \"aaa\"" << endl;
    total = countSubstrings("aaa");
    cout << "Count = " << total << endl;
    return 0;
}
