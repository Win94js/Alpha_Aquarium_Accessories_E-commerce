import { expect } from 'chai';
import sinon from 'sinon';
import bcrypt from 'bcryptjs';
import userModel from '../../modals/User.js';
import { postAdmin, singInAdmin, deleteUser, updateUserPermission, allUser } from '../../controller/auth.js';



describe('Account create Controller - postAdmin Logic Test', () => {
    let req, res;
    beforeEach(() => {
        req = { body: {}, user: null };
        res = { status: sinon.stub().returnsThis(), json: sinon.stub().returnsThis() };
    });
    afterEach(() => { sinon.restore(); });

    it('if email already exit return 400', async () => {
        req.body = { name: "Test User", email: "exist@gmail.com", password: "password123", cPassword: "password123" };
        sinon.stub(userModel, 'findOne').resolves({ email: "exist@gmail.com" });
        await postAdmin(req, res);
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.firstCall.args[0].errors.email).to.equal("Email already exists, try another");
    });

    it('if password and confirm password does not match return 400', async () => {
        req.body = { name: "Test User", email: "new@gmail.com", password: "password123", cPassword: "mismatchPassword" };
        sinon.stub(userModel, 'findOne').resolves(null);
        await postAdmin(req, res);
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.firstCall.args[0].errors.password).to.equal("Confirm password must match password");
    });
});

describe('Admin Login Controller - singInAdmin Logic Test', () => {
    let req, res, next;
    beforeEach(() => {
        req = { body: {}, ip: '127.0.0.1', get: sinon.stub().returns('Mozilla/5.0'), headers: { 'user-agent': 'Mozilla/5.0' } };
        res = { status: sinon.stub().returnsThis(), json: sinon.stub().returnsThis(), cookie: sinon.stub().returnsThis() };
        next = sinon.spy();
        sinon.stub(console, 'log'); // terminal မှာ error စာသားတွေ မရှုပ်အောင် ပိတ်ထားခြင်း
    });
    afterEach(() => { sinon.restore(); });

    it('if email is not found return 400', async () => {
        req.body = { email: 'wrong@gmail.com', password: 'password123' };
        const selectStub = sinon.stub().resolves(null);
        sinon.stub(userModel, 'findOne').returns({ select: selectStub });
        await singInAdmin(req, res, next);
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.firstCall.args[0].message).to.equal("Email Not Found!");
    });

    it('if password is invalid call next(err) with 400', async () => {
        req.body = { email: 'admin@gmail.com', password: 'wrongpassword' };
        const mockUser = { email: 'admin@gmail.com', password: 'hashedPassword' };
        const selectStub = sinon.stub().resolves(mockUser);
        sinon.stub(userModel, 'findOne').returns({ select: selectStub });
        sinon.stub(bcrypt, 'compare').resolves(false);
        await singInAdmin(req, res, next);
        expect(next.calledOnce).to.be.true;
        expect(next.firstCall.args[0].message).to.equal("Invalid Password");
    });
});

describe('Admin Delete User Controller - deleteUser Logic Test', () => {
    let req, res;
    beforeEach(() => {
        req = { params: {}, body: {}, user: { id: 'admin123', userRole: 1 } };
        res = { status: sinon.stub().returnsThis(), json: sinon.stub().returnsThis() };
    });
    afterEach(() => { sinon.restore(); });

    it('if try to delete protected users return 207 (Partial Success)', async () => {
        req.params.id = 'admin123';
        const mockProtectedUser = [{ _id: 'admin123', name: 'Admin User', userRole: 1 }];
        const selectStub = sinon.stub().resolves(mockProtectedUser);
        sinon.stub(userModel, 'find').returns({ select: selectStub });
        await deleteUser(req, res);
        expect(res.status.calledWith(207)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.include("Partial success");
    });

    it('if delete user successfully return 200', async () => {
        req.params.id = 'user456';
        const findStub = sinon.stub(userModel, 'find');
        findStub.onFirstCall().returns({ select: sinon.stub().resolves([]) });
        findStub.onSecondCall().returns({ select: sinon.stub().resolves([{ _id: 'user456', name: 'Staff', userRole: 4 }]) });
        sinon.stub(userModel, 'updateMany').resolves({ modifiedCount: 1 });
        await deleteUser(req, res);
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].totalDeleted).to.equal(1);
    });
});

describe('Admin Update User Controller - updateUserPermission Logic Test', () => {
    let req, res;
    beforeEach(() => {
        req = { params: { id: 'user123' }, body: { addPermissions: ['delete'], removePermissions: ['edit'] }, user: { id: 'admin123' } };
        res = { status: sinon.stub().returnsThis(), json: sinon.stub().returnsThis() };
    });
    afterEach(() => { sinon.restore(); });

    it('if update user permissions successfully return 200', async () => {
        sinon.stub(userModel, 'findById').resolves({ _id: 'user123', permissions: ['edit'] });
        const findUpdateStub = sinon.stub(userModel, 'findByIdAndUpdate');
        findUpdateStub.returns({ select: sinon.stub().resolves({ _id: 'user123', permissions: ['delete'] }) });
        await updateUserPermission(req, res);
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("User permissions update success");
    });

    it('if user to update is not found return 404', async () => {
        sinon.stub(userModel, 'findById').resolves(null);
        await updateUserPermission(req, res);
        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Update user not found!");
    });
});



