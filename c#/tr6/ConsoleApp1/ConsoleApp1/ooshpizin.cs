using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ConsoleApp1
{
    internal class ooshpizin: suckaDecoretor
    {
        public ooshpizin(Isucka sucka) : base(sucka)
            {
            }
            public override void AddBehavior()
            {
                Console.WriteLine("ooshpizin");
            }
        }
    }

