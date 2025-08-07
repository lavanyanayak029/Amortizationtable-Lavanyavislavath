import { LightningElement, track } from 'lwc';

export default class AmortizationTable extends LightningElement {
    principal = '';
    rate = '';
    months = '';
    
    @track schedule = [];
    

    columns = [
        { label: 'Month', fieldName: 'month', type: 'number', initialWidth: 80 },
        { label: 'Starting Balance', fieldName: 'startBalance', type: 'currency' },
        { label: 'EMI', fieldName: 'emi', type: 'currency' },
        { label: 'Interest Paid', fieldName: 'interest', type: 'currency' },
        { label: 'Principal Paid', fieldName: 'principalPaid', type: 'currency' },
        { label: 'Ending Balance', fieldName: 'endBalance', type: 'currency' },
    ];

    
    handlePrincipalChange(event) {
        this.principal = event.target.value;
    }

    handleRateChange(event) {
        this.rate = event.target.value;
    }

    handleMonthsChange(event) {
        this.months = event.target.value;
    }

    calculateSchedule() {
        const P = parseFloat(this.principal);
        const annualR = parseFloat(this.rate);
        const N = parseInt(this.months, 10);

        
        if (isNaN(P) || isNaN(annualR) || isNaN(N) || P <= 0 || annualR < 0 || N <= 0) {
            this.schedule = [];
            alert('Please enter valid positive values for all inputs.');
            return;
        }

        const R = annualR / 12 / 100; 
        
        const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

        let balance = P;
        this.schedule = [];

        for (let i = 1; i <= N; i++) {
            let interest = balance * R;
            let principalPaid = emi - interest;
            let endBalance = balance - principalPaid;

            
            if (endBalance < 0.01) endBalance = 0;

            this.schedule.push({
                id: i,
                month: i,
                startBalance: balance,
                emi: emi,
                interest: interest,
                principalPaid: principalPaid,
                endBalance: endBalance
            });

            balance = endBalance;
        }
    }

    resetForm() {
        this.principal = '';
        this.rate = '';
        this.months = '';
        this.schedule = [];
    }
}
