#include <iostream>
#include <vector>
using namespace std;

int removeDuplicates(vector<int> &nums) {
    int slow = 0;                               // next spot to write
    for (int fast = 0; fast < (int)nums.size(); fast++) {
        if (slow < 2 || nums[fast] != nums[slow - 2]) {
            nums[slow] = nums[fast];            // at most two copies allowed
            slow++;
        }
    }
    return slow;
}

void printFirst(const vector<int> &v, int k) {
    cout << "k = " << k << ", kept: ";
    for (int i = 0; i < k; i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {1, 1, 1, 2, 2, 3};
    vector<int> b = {0, 0, 1, 1, 1, 1, 2, 3, 3};

    int k = removeDuplicates(a);
    printFirst(a, k);
    k = removeDuplicates(b);
    printFirst(b, k);
    return 0;
}
