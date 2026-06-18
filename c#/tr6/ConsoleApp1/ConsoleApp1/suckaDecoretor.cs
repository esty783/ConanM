using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ConsoleApp1
{
    internal abstract class suckaDecoretor : Isucka
    {
        Isucka sucka;
        protected suckaDecoretor(Isucka s)
        {
            sucka = s;
        }
        public void hung()
        {
            sucka.hung();
            AddBehavior();
        }
        public abstract void AddBehavior();
    }
}
