#include <iostream>
#include <vector>
using namespace std;

void maxSubArrayWithIndices(const vector<int> &nums) {
    int current = 0, best = nums[0];
    int tempStart = 0, start = 0, end = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        current += nums[i];
        if (current > best) {
            best = current;
            start = tempStart;          // lock in where this run began
            end = i;
        }
        if (current < 0) {
            current = 0;
            tempStart = i + 1;          // a fresh run starts after i
        }
    }
    cout << "Max sum = " << best << " from index " << start << " to " << end << ": ";
    for (int i = start; i <= end; i++) {
        cout << nums[i] << " ";
    }
    cout << endl;
}

int main() {
    maxSubArrayWithIndices({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    maxSubArrayWithIndices({2, -8, 3, -2, 4, -10});
    maxSubArrayWithIndices({1, 2, 3});
    return 0;
}
