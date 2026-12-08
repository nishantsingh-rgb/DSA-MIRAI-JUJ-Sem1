#include <iostream>
#include <vector>
using namespace std;

// Add val to every index in [left, right] in O(1) by marking the edges.
void rangeAdd(vector<int> &diff, int left, int right, int val) {
    diff[left] += val;                  // start adding here
    diff[right + 1] -= val;             // stop adding after right
}

int main() {
    int n = 6;
    vector<int> diff(n + 1, 0);         // one extra slot for right + 1

    rangeAdd(diff, 1, 3, 5);
    rangeAdd(diff, 0, 2, 2);
    rangeAdd(diff, 4, 5, -1);

    cout << "Updates: +5 on [1,3], +2 on [0,2], -1 on [4,5]" << endl;
    cout << "Final array: ";
    int running = 0;
    for (int i = 0; i < n; i++) {
        running += diff[i];             // prefix sum of diff = final values
        cout << running << " ";
    }
    cout << endl;
    return 0;
}
