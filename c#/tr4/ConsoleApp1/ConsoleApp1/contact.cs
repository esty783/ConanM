using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ConsoleApp1
{
    internal class contact:Icontact
    {
        List<Icontact> shaps=new List<Icontact>();
        public int x {  get; set; }
        public int y { get; set; }

        public string Name { get; set; } 

        public void addShife(Icontact name)
        {
            shaps.Add(name);
        }
        public contact(string name,int x,int y)
        {
            this.Name = name;
            this.x = x; 
            this.y = y;
            move(0,0);
        }

        public void move(int x1,int y1)
        {
            string space = "";
            string enter = "";
            for (int i = 0; i < x1; i++)
            {
                space += " ";

            }
            for (int i = 0; i < y1; i++)
            {
                enter += "\n";
            }
            for (int i = 0; i < x; i++)
            {
               space += "-"; 
            }
            for (int i = 0; i < y; i++)
            {
                enter += "|\n";
            }
            Console.WriteLine(enter+space+Name);
            foreach (var item in shaps)
            {
                item.move(x1,y1);
            }
            if(shaps.Count > 0)
                Console.WriteLine("*************");

        }
    }
}
