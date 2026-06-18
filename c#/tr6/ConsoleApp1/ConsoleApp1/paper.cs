using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ConsoleApp1
{
    internal class paper:suckaDecoretor
    {
        public paper(Isucka sucka):base(sucka) 
        {

        }
        public override void AddBehavior()
        {
            Console.WriteLine("peper");
        }
        
    }
}
