using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace tr5
{
    internal abstract class Observable<T>
    {
        List<Ichysan<T>> observers;
        protected Observable()
        {
            observers = new List<Ichysan<T>>();
        }
        public void AddObserver(Ichysan<T> observer)
        {
            observers.Add(observer);
        }
        public void RemoveObserver(Ichysan<T> observer)
        {
            observers.Remove(observer);
        }
        public void Notify(T data)
        {
            foreach (var item in observers)
            {
                item.Update(data);
            }
        }
    }
}
