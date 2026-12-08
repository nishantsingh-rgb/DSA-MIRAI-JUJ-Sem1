#include <iostream>
#include <string>
using namespace std;

string toBinary(int n) {
    if (n == 0) {
        return "0";
    }
    string bits = "";
    while (n > 0) {
        bits = char('0' + (n & 1)) + bits;
        n = n >> 1;
    }
    return bits;
}

int main() {
    int n = 44;                                 // 101100
    cout << "Clearing bits of 44 one at a time:" << endl;
    int steps = 0;
    while (n > 0) {
        int next = n & (n - 1);                 // removes the LOWEST 1 bit
        cout << "  " << n << " (" << toBinary(n) << ") -> "
             << next << " (" << toBinary(next) << ")" << endl;
        n = next;
        steps++;
    }
    cout << "Steps = " << steps << " = number of set bits in 44" << endl;

    int m = 12;                                 // 1100
    cout << "12 & 11 = " << (m & (m - 1)) << endl;
    return 0;
}
