using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace tr5
{
    internal class Chaysan : Observable<int>
    {
        string low;
        string high;
        string mid;
        public void Caseca(int num)
        {
            if (num > 0)
            {
                //Notify();
            }

        }
    }
}
