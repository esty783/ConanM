using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ConsoleApp1
{
    internal class Aaa <T>
    {
        Dictionary<Enum, Queue<T>> dict=new Dictionary<Enum, Queue<T>>();
        public void EnqueuToDic(T item,Enum e)
        {
            dict[e].Enqueue( item);
        }
        public static string DequeueToDic(Enum e)
        {
            switch (e)
            {
                case Enum.high:
                    return di
            case Enum.low:
                    return dict[e].Dequeue();

            }
            return "guo";

        }
    }
}
