export default function MathQuestions() {
  return (
    <div className="text-gray-800">
      <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
        <h1 className="text-3xl font-bold mb-2">أسئلة الفصل الأول - المتسعات (المسائل الرياضية)</h1>
        <p className="text-gray-600 mt-2 text-lg">ملاحظة: أجب عن جميع المطالب بدقة مع كتابة القوانين والوحدات.</p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-3 bg-blue-50 p-2 rounded">س5: (متسعة منفردة مع عازل)</h2>
          <p className="mb-3 text-lg leading-relaxed">
            متسعة ذات الصفيحتين المتوازيتين سعتها <span className="font-bold text-red-600 inline-block" dir="ltr">(10 μF)</span> شحنت بواسطة بطارية فرق الجهد بين قطبيها <span className="font-bold text-red-600 inline-block" dir="ltr">(12 V)</span>، فإذا فُصلت المتسعة عن البطارية ثم أُدخل لوح من مادة عازلة كهربائياً ثابت عزلها <span className="font-bold text-red-600 inline-block" dir="ltr">(k = 6)</span> يملأ الحيز بين صفيحتيها. احسب:
          </p>
          <ol className="list-decimal list-inside space-y-2 pr-4 text-lg font-medium" start={16}>
            <li>الشحنة المختزنة في أي من صفيحتي المتسعة.</li>
            <li>سعة المتسعة بوجود العازل.</li>
            <li>فرق الجهد بين صفيحتي المتسعة بعد إدخال العازل.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-3 bg-blue-50 p-2 rounded">س6: (ربط مختلط)</h2>
          <p className="mb-3 text-lg leading-relaxed">
            ثلاث متسعات، الأولى <span className="font-bold text-red-600 inline-block" dir="ltr">(C₁ = 6 μF)</span> والثانية <span className="font-bold text-red-600 inline-block" dir="ltr">(C₂ = 3 μF)</span> مربوطتان مع بعضهما على التوالي، ومجموعتهما مربوطة على التوازي مع متسعة ثالثة <span className="font-bold text-red-600 inline-block" dir="ltr">(C₃ = 2 μF)</span>. رُبطت المجموعة بين قطبي بطارية فرق الجهد بين قطبيها <span className="font-bold text-red-600 inline-block" dir="ltr">(12 V)</span>. احسب:
          </p>
          <ol className="list-decimal list-inside space-y-2 pr-4 text-lg font-medium" start={19}>
            <li>السعة المكافئة للمجموعة.</li>
            <li>الشحنة الكلية المختزنة في المجموعة.</li>
            <li>الشحنة المختزنة في أي من صفيحتي كل متسعة <span dir="ltr" className="inline-block">(Q₁, Q₂, Q₃)</span>.</li>
            <li>الطاقة الكهربائية المختزنة في المجال الكهربائي للمتسعة الثالثة.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-3 bg-blue-50 p-2 rounded">س7: (ربط توازي مع إدخال عازل)</h2>
          <p className="mb-3 text-lg leading-relaxed">
            متسعتان <span className="font-bold text-red-600 inline-block" dir="ltr">(C₁ = 4 μF , C₂ = 8 μF)</span> مربوطتان مع بعضهما على التوازي، شُحنت مجموعتهما بشحنة كلية <span className="font-bold text-red-600 inline-block" dir="ltr">(600 μC)</span> بواسطة مصدر للفولتية المستمرة ثم فُصلت عنه. احسب:
          </p>
          <ol className="list-decimal list-inside space-y-2 pr-4 text-lg font-medium" start={23}>
            <li>مقدار الشحنة المختزنة في أي من صفيحتي كل متسعة.</li>
            <li>الطاقة المختزنة في المجال الكهربائي لكل متسعة قبل إدخال العازل.</li>
          </ol>
          <p className="mt-3 mb-3 text-lg leading-relaxed">
            أُدخل لوح من مادة عازلة ثابت عزلها <span className="font-bold text-red-600 inline-block" dir="ltr">(k = 2)</span> بين صفيحتي المتسعة الثانية (والمجموعة مفصولة). احسب:
          </p>
          <ol className="list-decimal list-inside space-y-2 pr-4 text-lg font-medium" start={25}>
            <li>مقدار السعة المكافئة الجديدة للمجموعة.</li>
            <li>مقدار فرق الجهد للمجموعة بعد إدخال العازل.</li>
            <li>مقدار الشحنة المختزنة في أي من صفيحتي كل متسعة بعد إدخال العازل.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-800 mb-3 bg-blue-50 p-2 rounded">س8: (دوائر RC - شحن وتفريغ)</h2>
          <p className="mb-3 text-lg leading-relaxed">
            دائرة كهربائية متوالية الربط تحتوي مصباحاً كهربائياً مقاومته <span className="font-bold text-red-600 inline-block" dir="ltr">(r = 10 Ω)</span> ومقاومة مقدارها <span className="font-bold text-red-600 inline-block" dir="ltr">(R = 20 Ω)</span> وبطارية مقدار فرق الجهد بين قطبيها <span className="font-bold text-red-600 inline-block" dir="ltr">(6 V)</span>. رُبطت في الدائرة متسعة ذات الصفيحتين المتوازيتين سعتها <span className="font-bold text-red-600 inline-block" dir="ltr">(5 μF)</span>. ما مقدار الشحنة المختزنة في أي من صفيحتي المتسعة والطاقة الكهربائية المختزنة في مجالها الكهربائي لو رُبطت المتسعة:
          </p>
          <ol className="list-decimal list-inside space-y-2 pr-4 text-lg font-medium" start={28}>
            <li>على التوازي مع المصباح؟ (احسب الشحنة).</li>
            <li>على التوازي مع المصباح؟ (احسب الطاقة).</li>
            <li>على التوالي مع المصباح والمقاومة والبطارية (بعد إفراغها من شحنتها)؟ (احسب الشحنة).</li>
            <li>على التوالي مع المصباح والمقاومة والبطارية؟ (احسب الطاقة).</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
