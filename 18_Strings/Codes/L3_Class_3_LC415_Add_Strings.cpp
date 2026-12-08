#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

string addStrings(const string &num1, const string &num2) {
    int i = num1.size() - 1, j = num2.size() - 1;
    int carry = 0;
    string result = "";
    while (i >= 0 || j >= 0 || carry > 0) {     // right to left, like on paper
        int sum = carry;
        if (i >= 0) {
            sum += num1[i] - '0';               // char digit -> int
            i--;
        }
        if (j >= 0) {
            sum += num2[j] - '0';
            j--;
        }
        result += (char)('0' + sum % 10);       // keep the last digit
        carry = sum / 10;
    }
    reverse(result.begin(), result.end());      // digits were built backwards
    return result;
}

int main() {
    cout << "11 + 123  = " << addStrings("11", "123") << endl;
    cout << "456 + 77  = " << addStrings("456", "77") << endl;
    cout << "999 + 1   = " << addStrings("999", "1") << endl;
    cout << "0 + 0     = " << addStrings("0", "0") << endl;
    return 0;
}
