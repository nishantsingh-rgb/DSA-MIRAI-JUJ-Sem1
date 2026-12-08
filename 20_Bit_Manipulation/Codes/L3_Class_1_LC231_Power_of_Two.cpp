#include <iostream>
using namespace std;

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;         // exactly one bit is set
}

int main() {
    int tests[] = {1, 16, 3, 0, -8, 1024, 1000};
    for (int k = 0; k < 7; k++) {
        cout << tests[k] << " -> " << (isPowerOfTwo(tests[k]) ? "true" : "false") << endl;
    }
    return 0;
}
