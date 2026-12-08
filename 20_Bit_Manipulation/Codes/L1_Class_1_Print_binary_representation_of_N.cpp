#include <iostream>
#include <string>
using namespace std;

// Method 1: peel off the last bit with & 1, then shift right
string toBinary(int n) {
    if (n == 0) {
        return "0";
    }
    string bits = "";
    while (n > 0) {
        int last = n & 1;                       // last bit is 0 or 1
        bits = char('0' + last) + bits;         // put it in FRONT
        n = n >> 1;                             // drop the last bit
    }
    return bits;
}

// Method 2: fixed width, check bits from the highest one down
void printBits(int n, int width) {
    for (int i = width - 1; i >= 0; i--) {
        cout << ((n >> i) & 1);
    }
    cout << endl;
}

int main() {
    int nums[] = {5, 13, 0, 255};
    for (int k = 0; k < 4; k++) {
        cout << nums[k] << " in binary = " << toBinary(nums[k]) << endl;
    }
    cout << "13 as 8 bits = ";
    printBits(13, 8);
    cout << "6 as 8 bits  = ";
    printBits(6, 8);
    return 0;
}
