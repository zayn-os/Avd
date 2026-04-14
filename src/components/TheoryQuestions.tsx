export default function TheoryQuestions() {
  return (
    <div className="text-gray-800">
      <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
        <h1 className="text-3xl font-bold mb-2">أسئلة الفصل الأول - المتسعات (القسم النظري)</h1>
        <p className="text-gray-600 mt-2 text-lg">إعداد: مدرس المادة | المادة: الفيزياء</p>
      </div>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-4 bg-blue-50 p-2 rounded">س1: أجب عن الأسئلة التالية (المفاهيم الأساسية):</h2>
          <ol className="list-decimal list-inside space-y-3 pr-4 text-lg">
            <li>ما المقصود بالمتسعة؟ وما الغرض من استخدامها في الدوائر الكهربائية؟</li>
            <li>لماذا لا يستعمل الموصل الكروي المنفرد المعزول لتخزين الشحنات الكهربائية إلا نادراً؟</li>
            <li>قارن بين العوازل القطبية والعوازل غير القطبية من حيث تأثير المجال الكهربائي الخارجي عليها.</li>
            <li>ماذا يحصل لمقدار المجال الكهربائي بين صفيحتي متسعة مشحونة ومفصولة عند إدخال مادة عازلة بينهما؟ ولماذا؟</li>
            <li>ما المقصود بـ "قوة العزل الكهربائي" لمادة ما؟ وما هي وحدة قياسها؟</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-4 bg-blue-50 p-2 rounded">س2: العوامل المؤثرة وأنواع المتسعات:</h2>
          <ol className="list-decimal list-inside space-y-3 pr-4 text-lg" start={6}>
            <li>ما هي العوامل المؤثرة في سعة المتسعة ذات الصفيحتين المتوازيتين؟ اكتب العلاقة الرياضية.</li>
            <li>مم تتألف المتسعة متغيرة السعة ذات الصفائح الدوارة؟ وكيف تتغير سعتها أثناء الدوران؟</li>
            <li>بم تمتاز المتسعة ذات الورق المشمع؟</li>
            <li>ما الفرق الأساسي الذي تمتاز به المتسعة الإلكتروليتية عن بقية المتسعات؟ وكيف توضع في الدائرة؟</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-4 bg-blue-50 p-2 rounded">س3: علل ما يأتي:</h2>
          <ol className="list-decimal list-inside space-y-3 pr-4 text-lg" start={10}>
            <li>المتسعة الموضوعة في دائرة التيار المستمر تعد مفتاحاً مفتوحاً.</li>
            <li>يحدد مقدار أقصى فرق جهد كهربائي يمكن أن تعمل عنده المتسعة.</li>
            <li>يزداد مقدار السعة المكافئة لمجموعة المتسعات المربوطة على التوازي.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-4 bg-blue-50 p-2 rounded">س4: التطبيقات والرسومات:</h2>
          <ol className="list-decimal list-inside space-y-3 pr-4 text-lg" start={13}>
            <li>اذكر ثلاثة تطبيقات عملية للمتسعة، ووضح الفائدة العملية من استعمال المتسعة في كل تطبيق.</li>
            <li>ارسم مخططاً بيانياً يوضح العلاقة بين تيار الشحن والزمن (في دائرة شحن المتسعة).</li>
            <li>ارسم مخططاً بيانياً يوضح العلاقة بين تيار التفريغ والزمن (في دائرة تفريغ المتسعة).</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
