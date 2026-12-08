#include <iostream>
#include <vector>
using namespace std;

vector<int> countBits(int n) {
    vector<int> ans(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ans[i] = ans[i >> 1] + (i & 1);         // bits of i/2, plus the last bit
    }
    return ans;
}

void printList(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    cout << "n = 2: ";
    printList(countBits(2));
    cout << "n = 5: ";
    printList(countBits(5));
    cout << "n = 8: ";
    printList(countBits(8));
    return 0;
}
