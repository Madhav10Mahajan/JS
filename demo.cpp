#include <bits/stdc++.h>

using namespace std;
int main()
{

    int n;
    cin >> n;
    string s;
    cin >> s;
    vector<vector<bool>> palindrome(n, vector<bool>(n, false));
    for (int i = 0; i < n; i++)
    {
        for (int j = i; j >= 0; j--)
        {
            if (i - j > 2)
            {
                if (s[i] == s[j] && palindrome[j + 1][i - 1])
                {
                    palindrome[j][i] = true;
                }
            }
            else
            {
                if (s[i] == s[j])
                {
                    palindrome[j][i] = true;
                }
            }
        }
    }
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            cout << palindrome[i][j] << " ";
        }
        cout << endl;
    }
}