#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

string addBinary(const string &a, const string &b) {
    int i = a.size() - 1, j = b.size() - 1;
    int carry = 0;
    string result = "";
    while (i >= 0 || j >= 0 || carry > 0) {
        int sum = carry;
        if (i >= 0) {
            sum += a[i] - '0';
            i--;
        }
        if (j >= 0) {
            sum += b[j] - '0';
            j--;
        }
        result += (char)('0' + sum % 2);        // base 2: keep sum % 2
        carry = sum / 2;
    }
    reverse(result.begin(), result.end());
    return result;
}

int main() {
    cout << "11 + 1       = " << addBinary("11", "1") << endl;
    cout << "1010 + 1011  = " << addBinary("1010", "1011") << endl;
    cout << "0 + 0        = " << addBinary("0", "0") << endl;
    return 0;
}
