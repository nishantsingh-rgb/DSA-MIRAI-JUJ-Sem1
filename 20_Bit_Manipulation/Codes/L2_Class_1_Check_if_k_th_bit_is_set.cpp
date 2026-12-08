#include <iostream>
using namespace std;

bool isKthBitSet(int n, int k) {
    return (n & (1 << k)) != 0;                 // mask has only bit k switched on
}

int setBit(int n, int k) {
    return n | (1 << k);                        // force bit k to 1
}

int clearBit(int n, int k) {
    return n & ~(1 << k);                       // force bit k to 0
}

int main() {
    int n = 13;                                 // 1101
    for (int k = 0; k < 4; k++) {
        cout << "Bit " << k << " of 13 is " << (isKthBitSet(n, k) ? "SET" : "not set") << endl;
    }
    cout << "Set bit 1 of 13   -> " << setBit(n, 1) << endl;     // 1111 = 15
    cout << "Clear bit 2 of 13 -> " << clearBit(n, 2) << endl;   // 1001 = 9
    cout << "Bit 4 of 500 is " << (isKthBitSet(500, 4) ? "SET" : "not set") << endl;
    return 0;
}
