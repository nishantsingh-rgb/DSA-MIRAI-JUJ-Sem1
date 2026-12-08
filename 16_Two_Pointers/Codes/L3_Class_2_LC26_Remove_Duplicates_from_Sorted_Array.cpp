#include <iostream>
#include <vector>
using namespace std;

int removeDuplicates(vector<int> &nums) {
    if (nums.empty()) {
        return 0;
    }
    int slow = 0;                               // last unique value kept
    for (int fast = 1; fast < (int)nums.size(); fast++) {
        if (nums[fast] != nums[slow]) {         // a new value
            slow++;
            nums[slow] = nums[fast];
        }
    }
    return slow + 1;
}

void printFirst(const vector<int> &v, int k) {
    cout << "k = " << k << ", unique: ";
    for (int i = 0; i < k; i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {1, 1, 2};
    vector<int> b = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};

    int k = removeDuplicates(a);
    printFirst(a, k);
    k = removeDuplicates(b);
    printFirst(b, k);
    return 0;
}
