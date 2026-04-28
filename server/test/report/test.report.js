import { expect } from 'chai';
import sinon from 'sinon';
import { orderModel } from '../../modals/Order.js';
import userModel from '../../modals/User.js';
import { productOrderModel } from '../../modals/ProductOrder.js';
import { getAdminReports } from '../../controller/report.js';

describe('Report Controller - Report Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = { user: { id: 'admin123' } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
        next = sinon.spy();
        sinon.stub(console, 'log');
    });

    afterEach(() => {
        sinon.restore();
    });

    it('if retrieve admin reports successfully return 200', async () => {
        // 1. countDocuments mock (Orders & Users)
        sinon.stub(orderModel, 'countDocuments').resolves(100);
        sinon.stub(userModel, 'countDocuments').resolves(50);

        // 2. aggregate mock (Total Sales, SalesByMonth, CategoryData, RecentOrders)
        const aggregateStub = sinon.stub(orderModel, 'aggregate');
        aggregateStub.onFirstCall().resolves([{ total: 5000 }]); // Total Sales Agg
        aggregateStub.onSecondCall().resolves([]); // SalesByMonth Agg
        aggregateStub.onThirdCall().resolves([]); // RecentOrders Agg


        sinon.stub(productOrderModel, 'aggregate').resolves([
            { name: 'Electronics', value: 3000 },
            { name: 'Fashion', value: 2000 }
        ]);

        await getAdminReports(req, res, next);

        expect(res.status.calledWith(200)).to.be.true;
        const response = res.json.getCall(0).args[0];
        expect(response.message).to.equal("Reports retrieved");
        expect(response.summary.totalOrders).to.equal(100);
        expect(response.summary.totalUsers).to.equal(50);
        expect(response.categoryData).to.have.lengthOf(2);
    });

    it('if aggregate error occur call next(err)', async () => {

        sinon.stub(orderModel, 'countDocuments').throws(new Error("Database Error"));

        await getAdminReports(req, res, next);

        expect(next.calledOnce).to.be.true;
    });
});
