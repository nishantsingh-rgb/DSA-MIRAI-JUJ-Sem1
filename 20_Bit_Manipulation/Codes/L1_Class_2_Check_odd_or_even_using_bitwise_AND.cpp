#include <iostream>
using namespace std;

bool isOdd(int n) {
    return (n & 1) == 1;                        // last bit 1 means odd
}

int main() {
    int nums[] = {7, 10, 0, 21, -3};
    for (int k = 0; k < 5; k++) {
        int n = nums[k];
        cout << n << " & 1 = " << (n & 1) << " -> ";
        if (isOdd(n)) {
            cout << "Odd" << endl;
        } else {
            cout << "Even" << endl;
        }
    }

    // The other operators on two small numbers
    int a = 12, b = 10;                         // 1100 and 1010
    cout << "12 & 10 = " << (a & b) << endl;    // 1000
    cout << "12 | 10 = " << (a | b) << endl;    // 1110
    cout << "12 ^ 10 = " << (a ^ b) << endl;    // 0110
    cout << "~12     = " << (~a) << endl;       // -(12 + 1)
    return 0;
}
