#include <iostream>
#include <vector>
using namespace std;

// Works for non-negative numbers only
int longestWithSumAtMostK(const vector<int> &arr, int k) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < (int)arr.size(); right++) {
        sum += arr[right];                  // expand the window
        while (sum > k) {                   // too big: shrink from the left
            sum -= arr[left];
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
            cout << "  new best window [" << left << ".." << right << "], sum = " << sum << endl;
        }
    }
    return best;
}

int main() {
    vector<int> arr = {3, 1, 2, 7, 4, 2, 1, 1, 5};
    cout << "arr = {3, 1, 2, 7, 4, 2, 1, 1, 5}, k = 8" << endl;
    int len = longestWithSumAtMostK(arr, 8);
    cout << "Longest length = " << len << endl;

    vector<int> arr2 = {10, 20, 30};
    cout << "arr = {10, 20, 30}, k = 5" << endl;
    len = longestWithSumAtMostK(arr2, 5);
    cout << "Longest length = " << len << endl;
    return 0;
}
