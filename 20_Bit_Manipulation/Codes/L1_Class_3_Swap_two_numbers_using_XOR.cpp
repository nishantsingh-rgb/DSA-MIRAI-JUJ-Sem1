#include <iostream>
using namespace std;

void xorSwap(int &a, int &b) {
    a = a ^ b;                                  // a holds a^b
    b = a ^ b;                                  // (a^b)^b = a
    a = a ^ b;                                  // (a^b)^a = b
}

int main() {
    int x = 5, y = 9;
    cout << "Before: x = " << x << ", y = " << y << endl;
    xorSwap(x, y);
    cout << "After:  x = " << x << ", y = " << y << endl;

    int p = -4, q = 17;
    cout << "Before: p = " << p << ", q = " << q << endl;
    xorSwap(p, q);
    cout << "After:  p = " << p << ", q = " << q << endl;
    return 0;
}
