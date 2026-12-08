#include <iostream>
using namespace std;

int hammingWeight(unsigned int n) {
    int count = 0;
    while (n > 0) {
        count += n & 1;                         // add the last bit
        n = n >> 1;                             // unsigned: zeros come in from the left
    }
    return count;
}

int main() {
    unsigned int tests[] = {11, 128, 2147483645};
    for (int k = 0; k < 3; k++) {
        cout << "Set bits in " << tests[k] << " = " << hammingWeight(tests[k]) << endl;
    }
    return 0;
}
