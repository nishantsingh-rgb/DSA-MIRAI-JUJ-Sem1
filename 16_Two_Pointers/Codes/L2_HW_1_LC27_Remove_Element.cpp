#include <iostream>
#include <vector>
using namespace std;

int removeElement(vector<int> &nums, int val) {
    int slow = 0;                               // next spot to keep a value
    for (int fast = 0; fast < (int)nums.size(); fast++) {
        if (nums[fast] != val) {
            nums[slow] = nums[fast];            // keep it
            slow++;
        }
    }
    return slow;                                // new length
}

void printFirst(const vector<int> &v, int k) {
    cout << "k = " << k << ", kept: ";
    for (int i = 0; i < k; i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {3, 2, 2, 3};
    vector<int> b = {0, 1, 2, 2, 3, 0, 4, 2};

    int k = removeElement(a, 3);
    printFirst(a, k);
    k = removeElement(b, 2);
    printFirst(b, k);
    return 0;
}
