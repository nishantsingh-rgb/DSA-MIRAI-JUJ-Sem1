#include <iostream>
using namespace std;

int hammingDistance(int x, int y) {
    int diff = x ^ y;                           // 1 exactly where the bits differ
    int count = 0;
    while (diff > 0) {
        count += diff & 1;
        diff = diff >> 1;
    }
    return count;
}

int main() {
    cout << "Distance(1, 4)  = " << hammingDistance(1, 4) << endl;    // 001 vs 100
    cout << "Distance(3, 1)  = " << hammingDistance(3, 1) << endl;    // 11 vs 01
    cout << "Distance(7, 7)  = " << hammingDistance(7, 7) << endl;
    cout << "Distance(10, 5) = " << hammingDistance(10, 5) << endl;   // 1010 vs 0101
    return 0;
}
