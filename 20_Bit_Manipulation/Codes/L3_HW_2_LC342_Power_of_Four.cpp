#include <iostream>
using namespace std;

bool isPowerOfFour(int n) {
    if (n <= 0 || (n & (n - 1)) != 0) {
        return false;                           // must be a power of 2 first
    }
    int pos = 0;
    while ((n & 1) == 0) {                      // find where the single 1 bit is
        n = n >> 1;
        pos++;
    }
    return pos % 2 == 0;                        // 4^k has its bit at an even position
}

int main() {
    int tests[] = {16, 8, 1, 64, 5, 0};
    for (int k = 0; k < 6; k++) {
        cout << tests[k] << " -> " << (isPowerOfFour(tests[k]) ? "true" : "false") << endl;
    }
    return 0;
}
