import { expect } from 'chai';
import sinon from 'sinon';
import { feedbackModel } from '../../modals/Feedback.js';
import { orderModel } from '../../modals/Order.js';
import { adminFeedbackModel } from '../../modals/AdminFeedback.js';
import { createFeedback, getFeedbackList, respondFeedback } from '../../controller/feedback.js';

describe('Feedback Controller - Feedback Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            body: {},
            params: {},
            user: { id: 'user123', userRole: 4 } // Default as normal user
        };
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

    // --- createFeedback Tests ---
    it('if title or description is missing return 400', async () => {
        req.body = { title: "" };
        await createFeedback(req, res, next);
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Title and description are required");
    });

    it('if order not found return 404', async () => {
        req.body = { title: "Great", description: "Good service", orderId: "ord123" };
        sinon.stub(orderModel, 'findById').resolves(null);
        await createFeedback(req, res, next);
        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Order not found");
    });

    // --- respondFeedback Tests ---
    it('if permission denied for respond return 403', async () => {
        req.user.userRole = 4; // Not an admin
        await respondFeedback(req, res, next);
        expect(res.status.calledWith(403)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Permission denied");
    });

    it('if respond feedback successfully return 201', async () => {
        req.user.userRole = 1; // Admin
        req.params.id = 'feed123';
        req.body = { response: "Thank you for feedback" };

        const mockFeedback = { _id: 'feed123', status: 'pending', save: sinon.stub().resolves() };
        sinon.stub(feedbackModel, 'findById').resolves(mockFeedback);
        sinon.stub(adminFeedbackModel, 'create').resolves({ response: "Thank you" });

        await respondFeedback(req, res, next);
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Feedback responded");
    });

    // --- getFeedbackList Tests ---
    it('if get feedback list successfully return 200', async () => {
        const mockFeedback = [{ _id: 'f1', title: 'Good' }];
        const findStub = {
            sort: sinon.stub().returnsThis(),
            populate: sinon.stub().returns({
                populate: sinon.stub().returns({
                    lean: sinon.stub().resolves(mockFeedback)
                })
            })
        };
        sinon.stub(feedbackModel, 'find').returns(findStub);
        sinon.stub(adminFeedbackModel, 'find').returns({
            populate: sinon.stub().returns({
                lean: sinon.stub().resolves([])
            })
        });

        await getFeedbackList(req, res, next);
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Feedback retrieved");
    });
});
