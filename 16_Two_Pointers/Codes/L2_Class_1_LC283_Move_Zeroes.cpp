#include <iostream>
#include <vector>
using namespace std;

void moveZeroes(vector<int> &nums) {
    int slow = 0;                               // next spot for a non-zero
    for (int fast = 0; fast < (int)nums.size(); fast++) {
        if (nums[fast] != 0) {
            int temp = nums[slow];
            nums[slow] = nums[fast];
            nums[fast] = temp;
            slow++;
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
    vector<int> a = {0, 1, 0, 3, 12};
    vector<int> b = {4, 0, 0, 5, 0, 6};

    moveZeroes(a);
    cout << "a: ";
    printVector(a);
    moveZeroes(b);
    cout << "b: ";
    printVector(b);
    return 0;
}
