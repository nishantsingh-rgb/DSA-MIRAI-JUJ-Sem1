#include <iostream>
#include <string>
using namespace std;

int binaryToDecimal(const string &bits) {
    int value = 0;
    for (int i = 0; i < (int)bits.size(); i++) {
        value = value << 1;                     // make room for the next bit
        if (bits[i] == '1') {
            value = value | 1;                  // switch the new last bit on
        }
    }
    return value;
}

int main() {
    string tests[] = {"101", "1101", "11111111", "0"};
    for (int k = 0; k < 4; k++) {
        cout << tests[k] << " -> " << binaryToDecimal(tests[k]) << endl;
    }
    return 0;
}
