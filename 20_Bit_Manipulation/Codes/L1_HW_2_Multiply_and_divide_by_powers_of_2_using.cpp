#include <iostream>
using namespace std;

int main() {
    int n = 13;
    for (int k = 0; k <= 3; k++) {
        cout << n << " << " << k << " = " << (n << k)
             << "   (13 * " << (1 << k) << ")" << endl;   // multiply by 2^k
    }
    for (int k = 0; k <= 3; k++) {
        cout << n << " >> " << k << " = " << (n >> k)
             << "   (13 / " << (1 << k) << ")" << endl;   // divide by 2^k, rounded down
    }
    int m = 100;
    cout << "100 * 8 using shift = " << (m << 3) << endl;
    cout << "100 / 8 using shift = " << (m >> 3) << endl;
    return 0;
}
