#include <iostream>
using namespace std;

int bitwiseComplement(int n) {
    if (n == 0) {
        return 1;                               // "0" flips to "1"
    }
    int mask = 1;
    while (mask < n) {
        mask = (mask << 1) | 1;                 // 1, 11, 111, ... (2^k - 1)
    }
    return n ^ mask;                            // flip only the bits n really uses
}

int main() {
    int tests[] = {5, 7, 10, 0, 1};
    for (int k = 0; k < 5; k++) {
        cout << "Complement of " << tests[k] << " = " << bitwiseComplement(tests[k]) << endl;
    }
    return 0;
}
