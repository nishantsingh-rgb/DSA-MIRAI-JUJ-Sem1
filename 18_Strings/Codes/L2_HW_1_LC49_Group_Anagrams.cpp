#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

vector<vector<string>> groupAnagrams(const vector<string> &strs) {
    unordered_map<string, int> groupOf;     // sorted word -> index of its group
    vector<vector<string>> result;
    for (int i = 0; i < (int)strs.size(); i++) {
        string key = strs[i];
        sort(key.begin(), key.end());       // all anagrams share this key
        if (groupOf.count(key) == 0) {
            groupOf[key] = result.size();   // first time: open a new group
            result.push_back(vector<string>());
        }
        result[groupOf[key]].push_back(strs[i]);
    }
    return result;
}

void printGroups(const vector<vector<string>> &groups) {
    for (int i = 0; i < (int)groups.size(); i++) {
        cout << "  [ ";
        for (int j = 0; j < (int)groups[i].size(); j++) {
            cout << groups[i][j] << " ";
        }
        cout << "]" << endl;
    }
}

int main() {
    vector<string> strs = {"eat", "tea", "tan", "ate", "nat", "bat"};
    cout << "{eat, tea, tan, ate, nat, bat}" << endl;
    printGroups(groupAnagrams(strs));

    vector<string> strs2 = {"a"};
    cout << "{a}" << endl;
    printGroups(groupAnagrams(strs2));
    return 0;
}
