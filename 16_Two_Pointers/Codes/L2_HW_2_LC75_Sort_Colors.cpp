#include <iostream>
#include <vector>
using namespace std;

void swapAt(vector<int> &v, int i, int j) {
    int temp = v[i];
    v[i] = v[j];
    v[j] = temp;
}

void sortColors(vector<int> &nums) {
    int low = 0, mid = 0, high = nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swapAt(nums, low, mid);     // 0 goes to the front zone
            low++;
            mid++;
        } else if (nums[mid] == 1) {
            mid++;                      // 1 stays in the middle
        } else {
            swapAt(nums, mid, high);    // 2 goes to the back zone
            high--;                     // do not move mid: check the new value
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {2, 0, 2, 1, 1, 0};
    vector<int> b = {2, 0, 1};

    sortColors(a);
    cout << "a: ";
    printVector(a);
    sortColors(b);
    cout << "b: ";
    printVector(b);
    return 0;
}
